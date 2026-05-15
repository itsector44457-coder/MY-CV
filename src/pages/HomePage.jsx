import WelcomeScreen from '../components/WelcomeScreen';
import AnimatedNameReveal from '../components/AnimatedNameReveal';
import Hero from '../components/Hero';

const HomePage = ({ data }) => {
  return (
    <>
      <WelcomeScreen welcome={data.welcome} />
      <AnimatedNameReveal profile={data.profile} nameReveal={data.nameReveal} />
      <Hero profile={data.profile} contact={data.contact} />
    </>
  );
};

export default HomePage;
