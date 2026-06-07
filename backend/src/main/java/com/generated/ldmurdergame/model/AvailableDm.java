package com.generated.ldmurdergame.model;

import java.util.List;

public record AvailableDm(
  int id,
  String name,
  String phone,
  String status,
  int proficiency,
  List<String> conflicts
) {
}
