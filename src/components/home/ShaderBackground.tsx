import { ImageDithering } from '@paper-design/shaders-react';

export function ShaderBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" style={{ backgroundColor: '#000C38' }}>
      <ImageDithering
        originalColors={false}
        type="8x8"
        size={2}
        colorSteps={2}
        scale={1}
        fit="cover"
        image="https://workers.paper.design/file-assets/01KDW76PHPHM58QKK4R4GG8503/01KDW7E56HWX71Y5JCJG0EDXAZ.png"
        colorBack="#00000000"
        colorFront="#0a0a0a"
        colorHighlight="#EAFF94"
        style={{ width: '100%', height: '100%' }}
      />
      {/* Gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/70 to-background" />
    </div>
  );
}
