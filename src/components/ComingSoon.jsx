import { Link } from "react-router-dom";
import {
  Construction,
  ArrowLeft,
} from "lucide-react";

function ComingSoon({ title }) {
  return (
    <section
      className="card"
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        padding: "40px 24px",
        textAlign: "center",
      }}
    >

      <Construction
        size={60}
        color="var(--primary)"
        style={{ margin: "0 auto 24px" }}
      />

      <h1>{title}</h1>

      <p style={{ margin: "16px 0 28px" }}>
        This page is currently under development
        and will be completed in the next phases
        of BarangayConnect.
      </p>

      <Link
        to="/dashboard"
        className="btn-primary"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

    </section>
  );
}

export default ComingSoon;