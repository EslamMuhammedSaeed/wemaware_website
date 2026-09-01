import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

export default function AskForQuestion() {
  return (
    <>
      <Navbar />

      <main style={{ minHeight: "60vh", paddingTop: "120px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 1.5rem" }}>
          <h1>Ask a Question</h1>
          <p>This page is coming soon.</p>
        </div>
      </main>

      <Footer />
    </>
  );
}
