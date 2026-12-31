import {
  PiBrowserDuotone,
  PiStorefrontDuotone,
  PiImagesDuotone,
  PiDeviceMobileDuotone,
  PiChartPieSliceDuotone,
  PiMapPinLineDuotone,
  PiMagnifyingGlassDuotone,
  PiSparkleDuotone,
  PiChatsCircleDuotone,
  PiMegaphoneSimpleDuotone,
  PiCursorClickDuotone,
  PiFunnelDuotone,
  PiPenNibDuotone,
  PiPaletteDuotone,
  PiNotebookDuotone,
  PiFilmSlateDuotone,
  PiRocketLaunchDuotone,
} from "react-icons/pi";
const symbols = [
  PiBrowserDuotone,
  PiStorefrontDuotone,
  PiImagesDuotone,
  PiDeviceMobileDuotone,
  PiChartPieSliceDuotone,
  PiMapPinLineDuotone,
  PiMagnifyingGlassDuotone,
  PiSparkleDuotone,
  PiChatsCircleDuotone,
  PiMegaphoneSimpleDuotone,
  PiCursorClickDuotone,
  PiFunnelDuotone,
  PiPenNibDuotone,
  PiPaletteDuotone,
  PiNotebookDuotone,
  PiFilmSlateDuotone,
  PiRocketLaunchDuotone,
];
export default function Medallion({ index, workflow, pillar }) {
  const Icon = symbols[index];
  return (
    <div aria-hidden="true" className={"medallion " + pillar}>
      <div className="etch">
        {Array.from(
          {
            length: 12,
          },
          (_, k) => (
            <i
              key={k}
              style={{
                transform:
                  "translate(-50%,-50%) rotate(" +
                  (k * 8 + index * 13) +
                  "deg)",
              }}
            />
          ),
        )}
      </div>
      <div className="coin">
        <Icon />
      </div>
      <small>
        {String(index + 1).padStart(2, "0")} / {pillar}
      </small>
      <div className="flow">{workflow}</div>
    </div>
  );
}
