import HeroSection from '../components/HeroSection';
import FeatureCards from '../components/FeatureCards';
import PageTransition from '../components/PageTransition';

const Home = () => {
  return (
    <PageTransition>
      <div className="min-h-screen select-none flex flex-col justify-between">
        <div>
          <HeroSection />
          <FeatureCards />
        </div>
        
        {/* Footer / CTA section */}
        <div className="py-16 text-center border-t border-white/10 mt-12 bg-black/40 font-mono">
          <h2 className="text-xl md:text-2xl font-bold mb-4 tracking-widest text-white/90">READY TO FACE REALITY?</h2>
          <p className="text-gray-500 mb-0 max-w-md mx-auto text-xs uppercase tracking-wide px-4">
            Warning: Diagnostic results may cause existential dread and a sudden, uncontrollable urge to touch grass.
          </p>
        </div>
      </div>
    </PageTransition>
  );
};

export default Home;
