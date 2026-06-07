package com.generated.ldmurdergame.model;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

public record Schedule(
  int id,
  int scriptId,
  String scriptName,
  int dmId,
  String dmName,
  LocalDate scheduleDate,
  LocalTime startTime,
  LocalTime endTime,
  String status,
  int playerCount,
  int maxPlayers,
  String roomNumber,
  LocalDateTime createdAt,
  LocalDateTime updatedAt
) {
}
