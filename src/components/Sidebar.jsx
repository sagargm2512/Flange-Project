export default function Sidebar({ params, setParams }) {

  const update = (key, value) => {
    setParams({ ...params, [key]: value });
  };

  const invalid =
    params.pcd <= params.innerRadius + params.boltHoleRadius * 2 ||
    params.pcd >= params.outerRadius - params.boltHoleRadius * 2;

  return (
    <div className="sidebar">
      <h3>Flange Parameters</h3>

      <label>Flange Type</label>
      <select value={params.type} onChange={e => update("type", e.target.value)}>
        <option value="slip-on">Slip-On</option>
        <option value="blind">Blind</option>
      </select>

      <label>Outer Radius (cm)</label>
      <input type="number" value={params.outerRadius} onChange={e => update("outerRadius", +e.target.value)} />

      {params.type === "slip-on" && (
        <>
          <label>Inner Radius (cm)</label>
          <input type="number" value={params.innerRadius} onChange={e => update("innerRadius", +e.target.value)} />
        </>
      )}

      <label>Thickness (cm)</label>
      <input type="number" value={params.thickness} onChange={e => update("thickness", +e.target.value)} />

      <label>Number of Bolt Holes</label>
      <input type="number" value={params.boltHoles} onChange={e => update("boltHoles", +e.target.value)} />

      <label>Bolt Hole Radius</label>
      <input type="number" value={params.boltHoleRadius} onChange={e => update("boltHoleRadius", +e.target.value)} />

      <label>PCD</label>
      <input type="number" value={params.pcd} onChange={e => update("pcd", +e.target.value)} />

      {invalid && (
        <div className="warning">
          ⚠ PCD must lie between inner and outer diameter with clearance
        </div>
      )}
    </div>
  );
}
