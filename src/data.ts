export const summaryStats = {
  steps: 8432,
  stepsGoal: 10000,
  calories: 1850,
  caloriesGoal: 2500,
  activeMinutes: 65,
  activeMinutesGoal: 60,
  heartRate: 72,
};

export const weeklyStepsData = [
  { day: 'Mon', steps: 6500 },
  { day: 'Tue', steps: 8200 },
  { day: 'Wed', steps: 10500 },
  { day: 'Thu', steps: 7800 },
  { day: 'Fri', steps: 12000 },
  { day: 'Sat', steps: 14500 },
  { day: 'Sun', steps: 9000 },
];

export const heartRateZonesData = [
  { name: 'Peak', value: 15, fill: '#ef4444' }, // red-500
  { name: 'Cardio', value: 45, fill: '#f97316' }, // orange-500
  { name: 'Fat Burn', value: 30, fill: '#eab308' }, // yellow-500
  { name: 'Warm Up', value: 10, fill: '#3b82f6' }, // blue-500
];

export const workoutHistoryData = [
  {
    id: 1,
    type: 'Running',
    date: 'Today, 8:00 AM',
    duration: '45 min',
    calories: 420,
    icon: 'Activity',
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
  },
  {
    id: 2,
    type: 'Cycling',
    date: 'Yesterday, 5:30 PM',
    duration: '60 min',
    calories: 550,
    icon: 'Bike',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
  },
  {
    id: 3,
    type: 'Yoga',
    date: 'Wed, 7:00 AM',
    duration: '30 min',
    calories: 150,
    icon: 'Flower2',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
  },
  {
    id: 4,
    type: 'Strength',
    date: 'Tue, 6:15 PM',
    duration: '50 min',
    calories: 380,
    icon: 'Dumbbell',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-100',
  }
];
