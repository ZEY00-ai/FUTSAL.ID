import HeroSection from '../../components/landing/HeroSection'
import EcosystemFlowGrid from '../../components/landing/EcosystemFlowGrid'
import DualRoleSplit from '../../components/landing/DualRoleSplit'
import PitchsideShowcase from '../../components/landing/PitchsideShowcase'
import ConversionBanner from '../../components/landing/ConversionBanner'

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <EcosystemFlowGrid />
      <DualRoleSplit />
      <PitchsideShowcase />
      <ConversionBanner />
    </>
  )
}