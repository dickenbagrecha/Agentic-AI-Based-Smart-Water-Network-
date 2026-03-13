export const mockTelemetry = [
  {
    device_id: "VALVE-001",
    status: "active", // "active", "warning", "critical", "offline"
    valve_position: 100,
    battery_voltage: 12.4,
    motor_current: 2.1,
    temperature: 32,
    signal_strength: -65,
    gps_location: [12.9716, 77.5946]
  },
  {
    device_id: "VALVE-002",
    status: "warning",
    valve_position: 50,
    battery_voltage: 11.2,
    motor_current: 3.5,
    temperature: 45,
    signal_strength: -80,
    gps_location: [12.9726, 77.5956]
  },
  {
    device_id: "VALVE-003",
    status: "critical",
    valve_position: 0,
    battery_voltage: 10.5,
    motor_current: 5.2,
    temperature: 65,
    signal_strength: -95,
    gps_location: [12.9706, 77.5936]
  },
  {
    device_id: "VALVE-004",
    status: "offline",
    valve_position: 0,
    battery_voltage: 0,
    motor_current: 0,
    temperature: 0,
    signal_strength: -120,
    gps_location: [12.9736, 77.5966]
  },
  {
    device_id: "GATEWAY-001",
    status: "active",
    type: "gateway",
    battery_voltage: 24.1,
    signal_strength: -55,
    gps_location: [12.9716, 77.5956]
  }
];

export const mockPumpMetrics = {
  status: "ON",
  flow_rate: 1500, // L/min
  water_detected: true,
  running_duration: "4h 30m",
  loop_duration: "8h 00m"
};

export const mockAlerts = [
  { id: 1, type: "critical", message: "Leak Detected on VALVE-003", time: "10 mins ago" },
  { id: 2, type: "warning", message: "High motor current on VALVE-002", time: "25 mins ago" },
  { id: 3, type: "info", message: "Pump scheduled irrigation started", time: "4 hours ago" }
];
