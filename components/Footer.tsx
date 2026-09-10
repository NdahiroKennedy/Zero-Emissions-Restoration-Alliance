import React from 'react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.585-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.585-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.585.069-4.85c.149-3.225 1.664-4.771 4.919-4.919 1.266-.058 1.644-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98.059-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44-.645-1.44-1.441-1.44z"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/>
  </svg>
);


const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black/20 text-soft-beige/80 py-12 px-6 md:px-12">
      <div className="container mx-auto text-center">
        <h3 className="text-3xl font-bold text-soft-beige mb-6">Contact</h3>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 mb-8">
          <a href="mailto:zeroemissionsrest@gmail.com" className="hover:text-white transition-colors duration-300">
            zeroemissionsrest@gmail.com
          </a>
          <div className="flex gap-6">
             <a href="https://www.instagram.com/zera.rw/" target="_blank" rel="noopener noreferrer" aria-label="Visit our Instagram page" className="hover:text-white transition-colors duration-300">
                <InstagramIcon />
             </a>
             <a href="https://www.linkedin.com/company/zera-i/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="Visit our LinkedIn page" className="hover:text-white transition-colors duration-300">
                <LinkedInIcon />
             </a>
          </div>
          <p>Kigali, Rwanda</p>
        </div>
        <div className="border-t border-soft-beige/20 pt-8 mt-8">
          <p className="text-lg italic text-soft-beige">
            Protecting nature and human dignity in all we do.
          </p>
          <p className="mt-4 text-sm">&copy; {new Date().getFullYear()} Zero Emissions Restoration Alliance. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
