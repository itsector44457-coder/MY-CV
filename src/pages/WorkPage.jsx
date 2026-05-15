import CinematicFeatured from '../components/CinematicFeatured';
import Projects from '../components/Projects';

const WorkPage = ({ data }) => {
  return (
    <div className="pt-20">
      <CinematicFeatured projects={data.projects} />
      <Projects projects={data.projects} />
    </div>
  );
};

export default WorkPage;
