package com.generated.ldmurdergame.controller;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import com.generated.ldmurdergame.model.Dm;
import com.generated.ldmurdergame.model.Schedule;
import com.generated.ldmurdergame.model.AvailableDm;
import com.generated.ldmurdergame.model.DmResponse;
import com.generated.ldmurdergame.service.DmService;

@RestController
@RequestMapping({"/dm", "/api/dm"})
public class DmController {

  private final DmService dmService;

  public DmController(DmService dmService) {
    this.dmService = dmService;
  }

  @GetMapping
  public DmResponse getDmData() {
    return dmService.getDmData();
  }

  @GetMapping("/available")
  public List<AvailableDm> getAvailableDms(
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime startTime,
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.TIME) LocalTime endTime,
      @RequestParam(required = false) Integer scriptId) {
    return dmService.getAvailableDms(date, startTime, endTime, scriptId);
  }

  @PostMapping
  public Dm saveDm(@RequestBody Dm dm) {
    return dmService.saveDm(dm);
  }

  @DeleteMapping("/{dmId}")
  public void deleteDm(@PathVariable int dmId) {
    dmService.deleteDm(dmId);
  }

  @PostMapping("/schedule")
  public Schedule createSchedule(@RequestBody Schedule schedule) {
    return dmService.createSchedule(schedule);
  }
}
