import Contact from '../components/Contact';
import ThanksScreen from '../components/ThanksScreen';

const ContactPage = ({ data }) => {
  return (
    <div className="pt-20">
      <Contact contact={data.contact} />
      <ThanksScreen contact={data.contact} />
    </div>
  );
};

export default ContactPage;
