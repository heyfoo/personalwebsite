import { ShaderBackground } from "@/components/home/ShaderBackground";
import { HeroSection } from "@/components/home/HeroSection";
import { Layout } from "@/components/layout/Layout";

const Index = () => {
  return (
    <Layout>
      <div className="relative">
        <ShaderBackground />
        <HeroSection />
      </div>
    </Layout>
  );
};

export default Index;

