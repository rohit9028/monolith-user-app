import { Helmet } from "react-helmet-async";
import { APP_NAME } from "../../constants";

const SEO = ({ title, description, image }) => (
  <Helmet>
    <title>{title ? `${title} | ${APP_NAME}` : APP_NAME}</title>
    {description && <meta name="description" content={description} />}
    <meta property="og:title" content={title ? `${title} | ${APP_NAME}` : APP_NAME} />
    {description && <meta property="og:description" content={description} />}
    {image && <meta property="og:image" content={image} />}
    <meta property="og:type" content="website" />
  </Helmet>
);

export default SEO;
