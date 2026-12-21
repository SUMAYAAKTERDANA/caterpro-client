import Navbar from './Navbar';
import Footer from './Footer';
import AIChatbot from './AIChatbot';

export default function PublicLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <AIChatbot />
    </>
  );
}