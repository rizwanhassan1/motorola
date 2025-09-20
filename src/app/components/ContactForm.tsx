const ContactForm = () => {
  return (
    <div className="mt-10 p-6 border rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="border p-2 rounded"/>
        <input type="email" placeholder="Your Email" className="border p-2 rounded"/>
        <textarea placeholder="Message" className="border p-2 rounded"></textarea>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Send</button>
      </form>
    </div>
  );
};

export default ContactForm;
