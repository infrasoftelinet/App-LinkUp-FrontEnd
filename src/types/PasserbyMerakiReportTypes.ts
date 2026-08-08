export type ProximityGraphDataDetail = {
  date: string;
  passersbyCount: number;
  visitorsCount: number;
  connectedCount: number;
};

export type ProximityGraphData = {
  passersbyAverage: number;
  visitorsAverage: number;
  connectedAverage: number;
  captureRatePercentage: number;
  graphDetails: ProximityGraphDataDetail[];
};

export type EngagementGraphDataDetail = {
  date: string;
  dailyVisitsAverage: number;
  fiveToTwentyMinutesCount: number;
  twentyToSixtyMinutesCount: number;
  oneToSixHoursCount: number;
  sixHoursOrMoreCount: number;
};

export type EngagementGraphData = {
  dailyVisitsAverage: number;
  fiveToTwentyMinutesAverage: number;
  twentyToSixtyMinutesAverage: number;
  oneToSixHoursAverage: number;
  sixOrMoreHoursAverage: number;
  graphDetails: EngagementGraphDataDetail[];
};

export type LoyaltyGraphDataDetail = {
  date: string;
  firstTimeCount: number;
  occasionalCount: number;
  weeklyCount: number;
  dailyCount: number;
};

export type LoyaltyGraphData = {
  firstTimeAverage: number;
  occasionalAverage: number;
  weeklyAverage: number;
  dailyAverage: number;
  dailyRepeatPercentage: number;
  graphDetails: LoyaltyGraphDataDetail[];
};
