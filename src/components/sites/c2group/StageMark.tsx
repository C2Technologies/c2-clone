const LAYERS = 24;

export function StageMark() {
  const layers = Array.from({ length: LAYERS }, (_, i) => {
    const t = i / (LAYERS - 1);
    const z = -53.75 + t * 107.5;
    const brightness = 0.6 + t * 0.4;
    return { z, brightness };
  });

  return (
    <div className="stage home-only" aria-hidden="true">
      <div className="fly">
        <div className="stage-shadow" />
        <div className="scroll3d">
          <div className="obj">
            {layers.map((layer) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={layer.z}
                className="layer"
                src="/sites/c2group/images/c2-mark.png"
                alt=""
                style={{
                  transform: `translateZ(${layer.z}px)`,
                  filter: `brightness(${layer.brightness.toFixed(3)})`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
