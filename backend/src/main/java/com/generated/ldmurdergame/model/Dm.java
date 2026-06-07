package com.generated.ldmurdergame.model;

import java.time.LocalDateTime;
import java.util.List;

public record Dm(
  int id,
  String name,
  String phone,
  String avatarUrl,
  String status,
  List<DmAvailability> availability,
  List<DmSkill> skills,
  LocalDateTime createdAt,
  LocalDateTime updatedAt
) {
}
