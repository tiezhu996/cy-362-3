package com.generated.ldmurdergame.model;

import java.time.LocalTime;

public record DmAvailability(
  int id,
  int dmId,
  int dayOfWeek,
  LocalTime startTime,
  LocalTime endTime
) {
}
