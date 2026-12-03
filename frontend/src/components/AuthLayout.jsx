import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { ROUTES } from "../constants/routes.js";
import "../styles/AuthV2.css";

// هنا الإطار المشترك لصفحات الدخول والتسجيل والتحقق: شريط علوي فيه الشعار ورجوع، وكرت أبيض في النص
// showBrand تبقى مقبولة عشان صفحات التسجيل ما تنكسر، لكن التصميم الجديد ما يحتاج القسم الأخضر
function AuthLayout({ subtitle, title, description, children }) {
  return (
    <main className="auth-page" dir="rtl">
      <header className="auth-bar">
        <Logo />
        <Link className="auth-back" to={ROUTES.HOME}>
          رجوع للصفحة
        </Link>
      </header>

      <section className="auth-box">
        <p className="auth-tag">{subtitle}</p>
        <h1>{title}</h1>
        <p className="auth-sub">{description}</p>
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;
