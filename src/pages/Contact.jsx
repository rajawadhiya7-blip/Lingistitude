import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <>
      <section className="bg-blue-100 py-10 text-center">
        <h1 className="text-3xl font-bold">Contact Us</h1>
      </section>
      <section className="px-4 py-10"><ContactForm /></section>
    </>
  )
}
