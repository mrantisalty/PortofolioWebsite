import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main className="bg-[#121212] text-white min-h-screen">
      {/* Navbar Fixed at Top */}
      <Navbar />

      {/* Page Content Sections */}
      <div className="pt-20"> {/* Padding to prevent navbar from overlapping content */}
        
        {/* Home Section */}
        <section 
          id="home" 
          className="h-screen flex flex-col items-center justify-center bg-[#1a1a1a] border-b border-neutral-800"
        >
          <h1 className="text-5xl font-bold mb-4">Welcome (Home Section)</h1>
          <p className="text-gray-400">This is where your intro or hero banner goes.</p>
        </section>

        {/* About Me Section */}
        <section 
          id="about" 
          className="h-screen flex flex-col items-center justify-center bg-[#121212] border-b border-neutral-800"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-gray-400">Share your background, journey, and stories here.</p>
        </section>

        {/* Skills Section */}
        <section 
          id="skills" 
          className="h-screen flex flex-col items-center justify-center bg-[#1a1a1a] border-b border-neutral-800"
        >
          <h2 className="text-4xl font-bold mb-4">My Skills</h2>
          <p className="text-gray-400">Display your technical toolkit, frameworks, and expert capabilities.</p>
        </section>

        {/* Projects Section */}
        <section 
          id="projects" 
          className="h-screen flex flex-col items-center justify-center bg-[#121212] border-b border-neutral-800"
        >
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-gray-400">Showcase cards or links to your favorite development builds.</p>
        </section>

        {/* Contact Section */}
        <section 
          id="contact" 
          className="h-screen flex flex-col items-center justify-center bg-[#1a1a1a]"
        >
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-gray-400 mb-2">Provide a contact form, email address, or social links.</p>
          <p className="text-sm text-[#FF6B00]">Bottom of the Page</p>
        </section>

      </div>
    </main>
  );
}