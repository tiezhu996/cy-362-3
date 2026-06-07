package com.generated.ldmurdergame.model;

import java.time.LocalDateTime;

public record Script(
  int id,
  String name,
  String type,
  String difficulty,
  int duration,
  int playerCount,
  String description,
  String coverUrl,
  LocalDateTime createdAt
) {
}
