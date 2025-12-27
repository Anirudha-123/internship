import { useEffect, useState } from "react";

const VirtualPet = () => {
  const [hunger, setHunger] = useState(50);
  const [happiness, setHappiness] = useState(50);
  const [energy, setEnergy] = useState(50);
  const [petPosition, setPetPosition] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Auto decrease stats
  useEffect(() => {
    const interval = setInterval(() => {
      setHunger((h) => Math.min(100, h + 2));
      setHappiness((h) => Math.max(0, h - 1));
      setEnergy((e) => Math.max(0, e - 1));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isRunning || energy <= 0) return;

    const runInterval = setInterval(() => {
      setPetPosition((p) => (p >= 180 ? 0 : p + 10));
      setEnergy((e) => Math.max(0, e - 2));

      setHappiness((h) => (hunger < 80 ? Math.min(100, h + 1) : h));
    }, 300);

    return () => clearInterval(runInterval);
  }, [isRunning, energy, hunger]);

  const handleDrop = (e) => {
    e.preventDefault();
    const food = e.dataTransfer.getData("food");
    if (!food) return;

    setHunger((h) => Math.max(0, h - 15));
    setEnergy((e) => Math.min(100, e + 10));
    setHappiness((h) => Math.min(100, h + 5));
  };

  const handleSleep = () => {
    setEnergy((e) => Math.min(100, e + 15));
    setHappiness((h) => Math.min(100, h + 3));
  };

  return (
    <div className="container d-flex justify-content-center mt-5">
      <div className="card shadow-lg p-3" style={{ width: "380px" }}>
        <h4 className="text-center mb-3">🐾 Virtual Pet Simulator</h4>

        <div
          className="border rounded mb-3 position-relative"
          style={{ height: "120px", background: "#f8f9fa" }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <div
            className="position-absolute bottom-0"
            style={{
              fontSize: "64px",
              transform: `translateX(${petPosition}px)`,
            }}
          >
            🐶
          </div>
        </div>

        {/* Draggable Food */}
        <div className="text-center mb-3">
          <span
            draggable
            className="fs-2"
            style={{ cursor: "grab" }}
            onDragStart={(e) => e.dataTransfer.setData("food", "apple")}
            title="Drag food to pet"
          >
            🍎
          </span>
        </div>

        {/* Stats */}
        <div className="mb-2">
          <small>🍗 Hunger</small>
          <div className="progress">
            <div
              className="progress-bar bg-danger"
              style={{ width: `${hunger}%` }}
            >
              {hunger}%
            </div>
          </div>
        </div>

        <div className="mb-2">
          <small>😊 Happiness</small>
          <div className="progress">
            <div
              className="progress-bar bg-success"
              style={{ width: `${happiness}%` }}
            >
              {happiness}%
            </div>
          </div>
        </div>

        <div className="mb-3">
          <small>⚡ Energy</small>
          <div className="progress">
            <div
              className="progress-bar bg-warning text-dark"
              style={{ width: `${energy}%` }}
            >
              {energy}%
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between">
          <button
            className="btn btn-primary btn-sm"
            disabled={energy <= 0}
            onClick={() => setIsRunning(true)}
          >
            🏃 Run
          </button>

          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setIsRunning(false)}
          >
            ⏹ Stop
          </button>

          <button className="btn btn-success btn-sm" onClick={handleSleep}>
            😴 Sleep
          </button>
        </div>

        {(hunger > 80 || energy < 20) && (
          <div className="alert alert-danger mt-3 p-2 text-center">
            ⚠ Your pet needs attention!
          </div>
        )}
      </div>
    </div>
  );
};

export default VirtualPet;
