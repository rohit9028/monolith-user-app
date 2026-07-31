import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { FiMic, FiX, FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import {
  closeVoiceSearchModal,
  selectIsVoiceModalOpen,
  setVoiceSearchQuery,
} from "../../redux/slices/searchSlice";
import recommendationService from "../../services/recommendation.service";

const VoiceSearchModal = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isOpen = useSelector(selectIsVoiceModalOpen);

  const [status, setStatus] = useState("idle"); // idle, listening, processing, success, error, unsupported
  const [transcriptText, setTranscriptText] = useState("");
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      setStatus("idle");
      setTranscriptText("");
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("unsupported");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setStatus("listening");
      };

      recognition.onresult = (event) => {
        const text = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");

        setTranscriptText(text);

        if (event.results[0].isFinal) {
          setStatus("processing");
          dispatch(setVoiceSearchQuery(text));

          // Record voice search event
          recommendationService.recordEvent({
            eventType: "search",
            metadata: { searchType: "voice", query: text },
          });

          setTimeout(() => {
            setStatus("success");
            dispatch(closeVoiceSearchModal());
            navigate(`/products?search=${encodeURIComponent(text)}`);
          }, 800);
        }
      };

      recognition.onerror = (event) => {
        if (event.error === "not-allowed") {
          setStatus("permission_denied");
        } else {
          setStatus("error");
        }
      };

      recognition.onend = () => {
        if (status === "listening") {
          setStatus("no_speech");
        }
      };

      recognition.start();
    } catch (err) {
      setStatus("error");
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
      }
    };
  }, [isOpen, dispatch, navigate]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-card border border-line p-8 rounded-3xl max-w-md w-full shadow-2xl relative text-center font-sans space-y-6"
        >
          {/* Close button */}
          <button
            onClick={() => dispatch(closeVoiceSearchModal())}
            className="absolute top-4 right-4 p-2 text-muted hover:text-ink transition-colors"
          >
            <FiX size={20} />
          </button>

          {/* Listening Pulsing Mic Circle */}
          <div className="flex justify-center pt-2">
            {status === "listening" && (
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center animate-ping absolute inset-0" />
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-glow text-white text-3xl relative z-10">
                  <FiMic />
                </div>
              </div>
            )}

            {status === "processing" && (
              <div className="w-24 h-24 rounded-full bg-indigo-500/20 border border-indigo-500 flex items-center justify-center text-indigo-400 text-3xl animate-spin">
                <FiMic />
              </div>
            )}

            {status === "success" && (
              <div className="w-24 h-24 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 text-4xl">
                <FiCheckCircle />
              </div>
            )}

            {(status === "permission_denied" || status === "unsupported" || status === "error" || status === "no_speech") && (
              <div className="w-24 h-24 rounded-full bg-rose-500/20 border border-rose-500 flex items-center justify-center text-rose-400 text-4xl">
                <FiAlertCircle />
              </div>
            )}
          </div>

          {/* Status Message */}
          <div>
            <h3 className="text-xl font-bold font-display text-ink">
              {status === "listening" && "Listening..."}
              {status === "processing" && "Processing Voice..."}
              {status === "success" && "Search Ready!"}
              {status === "permission_denied" && "Microphone Access Denied"}
              {status === "unsupported" && "Browser Unsupported"}
              {status === "no_speech" && "No Speech Detected"}
              {status === "error" && "Voice Error"}
            </h3>

            <p className="text-xs text-muted mt-2 min-h-[40px]">
              {status === "listening" && (transcriptText || "Say something like 'Black running shoes' or 'Wireless headphones'")}
              {status === "processing" && `Searching for "${transcriptText}"...`}
              {status === "permission_denied" && "Please allow microphone permissions in your browser bar."}
              {status === "unsupported" && "Your web browser does not support Speech Recognition API."}
              {status === "no_speech" && "We couldn't hear you clearly. Please try again."}
              {status === "error" && "An unexpected error occurred with speech input."}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-2">
            {(status === "no_speech" || status === "error") && (
              <button
                onClick={() => setStatus("idle")}
                className="flex-1 btn-primary py-2.5 text-xs font-bold"
              >
                Try Again
              </button>
            )}
            <button
              onClick={() => dispatch(closeVoiceSearchModal())}
              className="flex-1 border border-line py-2.5 text-xs font-bold text-muted hover:text-ink rounded-xl"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default VoiceSearchModal;
