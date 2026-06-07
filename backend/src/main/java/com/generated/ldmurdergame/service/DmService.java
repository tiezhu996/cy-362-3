package com.generated.ldmurdergame.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import com.generated.ldmurdergame.model.Dm;
import com.generated.ldmurdergame.model.Script;
import com.generated.ldmurdergame.model.DmAvailability;
import com.generated.ldmurdergame.model.DmSkill;
import com.generated.ldmurdergame.model.Schedule;
import com.generated.ldmurdergame.model.AvailableDm;
import com.generated.ldmurdergame.model.DmResponse;

@Service
public class DmService {

  private final List<Dm> dms = new ArrayList<>();
  private final List<Script> scripts = new ArrayList<>();
  private final List<Schedule> schedules = new ArrayList<>();

  public DmService() {
    initMockData();
  }

  private void initMockData() {
    scripts.add(new Script(1, "悬崖边上的根号3", "硬核推理", "困难", 360, 7, "科幻硬核推理本，多重反转", null, LocalDateTime.now()));
    scripts.add(new Script(2, "年轮", "情感还原", "中等", 300, 5, "经典情感还原本，口碑极佳", null, LocalDateTime.now()));
    scripts.add(new Script(3, "窗边的女人", "恐怖推理", "中等", 240, 6, "南大碎尸案改编，细思极恐", null, LocalDateTime.now()));
    scripts.add(new Script(4, "青楼", "欢乐机制", "简单", 240, 7, "古风欢乐机制本，互动性强", null, LocalDateTime.now()));
    scripts.add(new Script(5, "死者在幻夜中醒来", "硬核推理", "困难", 420, 7, "罗莱特作品，叙诡天花板", null, LocalDateTime.now()));

    dms.add(new Dm(1, "老张", "13800138001", null, "active",
      List.of(
        new DmAvailability(1, 1, 1, LocalTime.of(14, 0), LocalTime.of(22, 0)),
        new DmAvailability(2, 1, 2, LocalTime.of(14, 0), LocalTime.of(22, 0)),
        new DmAvailability(3, 1, 3, LocalTime.of(18, 0), LocalTime.of(23, 0)),
        new DmAvailability(4, 1, 5, LocalTime.of(14, 0), LocalTime.of(23, 0)),
        new DmAvailability(5, 1, 6, LocalTime.of(10, 0), LocalTime.of(23, 0)),
        new DmAvailability(6, 1, 0, LocalTime.of(10, 0), LocalTime.of(23, 0))
      ),
      List.of(
        new DmSkill(1, 1, 1, "悬崖边上的根号3", 95),
        new DmSkill(2, 1, 2, "年轮", 90),
        new DmSkill(3, 1, 5, "死者在幻夜中醒来", 85)
      ),
      LocalDateTime.now(), LocalDateTime.now()));

    dms.add(new Dm(2, "小李", "13800138002", null, "active",
      List.of(
        new DmAvailability(7, 2, 1, LocalTime.of(18, 0), LocalTime.of(23, 0)),
        new DmAvailability(8, 2, 2, LocalTime.of(18, 0), LocalTime.of(23, 0)),
        new DmAvailability(9, 2, 3, LocalTime.of(18, 0), LocalTime.of(23, 0)),
        new DmAvailability(10, 2, 4, LocalTime.of(18, 0), LocalTime.of(23, 0)),
        new DmAvailability(11, 2, 5, LocalTime.of(14, 0), LocalTime.of(23, 0)),
        new DmAvailability(12, 2, 6, LocalTime.of(10, 0), LocalTime.of(23, 0)),
        new DmAvailability(13, 2, 0, LocalTime.of(10, 0), LocalTime.of(23, 0))
      ),
      List.of(
        new DmSkill(4, 2, 2, "年轮", 95),
        new DmSkill(5, 2, 3, "窗边的女人", 88),
        new DmSkill(6, 2, 4, "青楼", 92)
      ),
      LocalDateTime.now(), LocalDateTime.now()));

    dms.add(new Dm(3, "老王", "13800138003", null, "active",
      List.of(
        new DmAvailability(14, 3, 3, LocalTime.of(14, 0), LocalTime.of(22, 0)),
        new DmAvailability(15, 3, 4, LocalTime.of(14, 0), LocalTime.of(22, 0)),
        new DmAvailability(16, 3, 5, LocalTime.of(14, 0), LocalTime.of(22, 0)),
        new DmAvailability(17, 3, 6, LocalTime.of(14, 0), LocalTime.of(22, 0)),
        new DmAvailability(18, 3, 0, LocalTime.of(14, 0), LocalTime.of(22, 0))
      ),
      List.of(
        new DmSkill(7, 3, 1, "悬崖边上的根号3", 85),
        new DmSkill(8, 3, 3, "窗边的女人", 90),
        new DmSkill(9, 3, 5, "死者在幻夜中醒来", 95)
      ),
      LocalDateTime.now(), LocalDateTime.now()));

    dms.add(new Dm(4, "阿花", "13800138004", null, "active",
      List.of(
        new DmAvailability(19, 4, 1, LocalTime.of(14, 0), LocalTime.of(23, 0)),
        new DmAvailability(20, 4, 2, LocalTime.of(14, 0), LocalTime.of(23, 0)),
        new DmAvailability(21, 4, 4, LocalTime.of(14, 0), LocalTime.of(23, 0)),
        new DmAvailability(22, 4, 6, LocalTime.of(10, 0), LocalTime.of(23, 0)),
        new DmAvailability(23, 4, 0, LocalTime.of(10, 0), LocalTime.of(23, 0))
      ),
      List.of(
        new DmSkill(10, 4, 2, "年轮", 88),
        new DmSkill(11, 4, 4, "青楼", 95),
        new DmSkill(12, 4, 1, "悬崖边上的根号3", 80)
      ),
      LocalDateTime.now(), LocalDateTime.now()));

    schedules.add(new Schedule(1, 1, "悬崖边上的根号3", 1, "老张",
      LocalDate.of(2026, 6, 7), LocalTime.of(14, 0), LocalTime.of(20, 0),
      "confirmed", 5, 7, "A101", LocalDateTime.now(), LocalDateTime.now()));
    schedules.add(new Schedule(2, 2, "年轮", 2, "小李",
      LocalDate.of(2026, 6, 7), LocalTime.of(19, 0), LocalTime.of(24, 0),
      "pending", 3, 5, "A102", LocalDateTime.now(), LocalDateTime.now()));
    schedules.add(new Schedule(3, 3, "窗边的女人", 3, "老王",
      LocalDate.of(2026, 6, 8), LocalTime.of(14, 0), LocalTime.of(18, 0),
      "confirmed", 6, 6, "B201", LocalDateTime.now(), LocalDateTime.now()));
  }

  public DmResponse getDmData() {
    return new DmResponse(dms, scripts, schedules);
  }

  public List<AvailableDm> getAvailableDms(LocalDate date, LocalTime startTime, LocalTime endTime, Integer scriptId) {
    int dayOfWeek = date.getDayOfWeek().getValue() % 7;
    List<AvailableDm> result = new ArrayList<>();

    for (Dm dm : dms) {
      if (!"active".equals(dm.status())) {
        continue;
      }

      List<String> conflicts = new ArrayList<>();
      boolean isAvailable = false;

      for (DmAvailability avail : dm.availability()) {
        if (avail.dayOfWeek() == dayOfWeek) {
          if (!startTime.isBefore(avail.startTime()) && !endTime.isAfter(avail.endTime())) {
            isAvailable = true;
          } else {
            conflicts.add("可用时段: " + avail.startTime() + " - " + avail.endTime());
          }
        }
      }

      if (!isAvailable) {
        if (conflicts.isEmpty()) {
          conflicts.add("该DM当日不上班");
        }
        continue;
      }

      for (Schedule sched : schedules) {
        if (sched.dmId() == dm.id() && sched.scheduleDate().equals(date) && !"cancelled".equals(sched.status())) {
          if (startTime.isBefore(sched.endTime()) && endTime.isAfter(sched.startTime())) {
            conflicts.add("与已有场次冲突: " + sched.scriptName() + " (" + sched.startTime() + "-" + sched.endTime() + ")");
          }
        }
      }

      int proficiency = 0;
      if (scriptId != null) {
        for (DmSkill skill : dm.skills()) {
          if (skill.scriptId() == scriptId) {
            proficiency = skill.proficiency();
            break;
          }
        }
        if (proficiency == 0) {
          conflicts.add("该DM不擅长此剧本");
        }
      }

      result.add(new AvailableDm(dm.id(), dm.name(), dm.phone(),
        conflicts.isEmpty() ? "available" : "warning", proficiency, conflicts));
    }

    return result.stream()
      .sorted((a, b) -> {
        if (!a.conflicts().isEmpty() && b.conflicts().isEmpty()) return 1;
        if (a.conflicts().isEmpty() && !b.conflicts().isEmpty()) return -1;
        return Integer.compare(b.proficiency(), a.proficiency());
      })
      .collect(Collectors.toList());
  }

  public Schedule createSchedule(Schedule schedule) {
    int newId = schedules.stream().mapToInt(Schedule::id).max().orElse(0) + 1;
    Script script = scripts.stream().filter(s -> s.id() == schedule.scriptId()).findFirst().orElse(null);
    Dm dm = dms.stream().filter(d -> d.id() == schedule.dmId()).findFirst().orElse(null);
    Schedule newSchedule = new Schedule(
      newId,
      schedule.scriptId(),
      script != null ? script.name() : "",
      schedule.dmId(),
      dm != null ? dm.name() : "",
      schedule.scheduleDate(),
      schedule.startTime(),
      schedule.endTime(),
      schedule.status() != null ? schedule.status() : "pending",
      schedule.playerCount(),
      schedule.maxPlayers(),
      schedule.roomNumber(),
      LocalDateTime.now(),
      LocalDateTime.now()
    );
    schedules.add(newSchedule);
    return newSchedule;
  }

  public Dm saveDm(Dm dm) {
    if (dm.id() == 0) {
      int newId = dms.stream().mapToInt(Dm::id).max().orElse(0) + 1;
      Dm newDm = new Dm(newId, dm.name(), dm.phone(), dm.avatarUrl(),
        dm.status() != null ? dm.status() : "active",
        dm.availability() != null ? dm.availability() : new ArrayList<>(),
        dm.skills() != null ? dm.skills() : new ArrayList<>(),
        LocalDateTime.now(), LocalDateTime.now());
      dms.add(newDm);
      return newDm;
    } else {
      for (int i = 0; i < dms.size(); i++) {
        if (dms.get(i).id() == dm.id()) {
          Dm updated = new Dm(dm.id(), dm.name(), dm.phone(), dm.avatarUrl(),
            dm.status() != null ? dm.status() : dms.get(i).status(),
            dm.availability() != null ? dm.availability() : dms.get(i).availability(),
            dm.skills() != null ? dm.skills() : dms.get(i).skills(),
            dms.get(i).createdAt(), LocalDateTime.now());
          dms.set(i, updated);
          return updated;
        }
      }
      return dm;
    }
  }

  public void deleteDm(int dmId) {
    dms.removeIf(d -> d.id() == dmId);
  }
}
