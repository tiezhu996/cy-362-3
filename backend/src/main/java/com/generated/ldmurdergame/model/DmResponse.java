package com.generated.ldmurdergame.model;

import java.util.List;

public record DmResponse(
  List<Dm> dms,
  List<Script> scripts,
  List<Schedule> schedules
) {
}
