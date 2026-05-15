import AboutPage from '../components/AboutPage';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Certificates from '../components/Certificates';

const AboutPageView = ({ data }) => {
  return (
    <div className="pt-20">
      <AboutPage
        profile={data.profile}
        journey={data.journey}
        skills={data.personalSkills}
        contact={data.contact}
      />
      <Experience journey={data.journey} />
      <Skills skills={data.personalSkills} />
      <Certificates certificates={data.certificates} />
    </div>
  );
};

export default AboutPageView;
