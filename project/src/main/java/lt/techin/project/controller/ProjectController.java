package lt.techin.project.controller;

import lt.techin.project.dto.ProjectMapper;
import lt.techin.project.dto.ProjectRequestDto;
import lt.techin.project.dto.ProjectResponseDto;
import lt.techin.project.entity.Project;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import lt.techin.project.service.ProjectService;

import java.util.List;
import java.util.Map;

//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/projects")
public class ProjectController {
    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }
@PostMapping
    public ResponseEntity<ProjectResponseDto> create(@Valid @RequestBody ProjectRequestDto requestDto) {
Project project = ProjectMapper.toEntity(requestDto);
        Project created = projectService.create(project);
return ResponseEntity.status(HttpStatus.CREATED).body(ProjectMapper.toDto(created));
}

@GetMapping
    public ResponseEntity<List<ProjectResponseDto>> getAll() {
        List<ProjectResponseDto> list = projectService.getAll()
                .stream()
                .map(ProjectMapper::toDto)
                .toList();
        return ResponseEntity.ok(list);
}

@GetMapping("/{id}")
    public ResponseEntity<ProjectResponseDto> getById(@PathVariable Long id) {
        Project project = projectService.getById(id);
        return ResponseEntity.ok(ProjectMapper.toDto(project));
}

@PutMapping("/{id}")
    public ResponseEntity<ProjectResponseDto> update(@PathVariable Long id, @Valid @RequestBody ProjectRequestDto requestDto) {
Project project = ProjectMapper.toEntity(requestDto);
Project updated = projectService.update(id, project);
return ResponseEntity.ok(ProjectMapper.toDto(updated));
    }

@DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        projectService.delete(id);
    return ResponseEntity.noContent().build();
}
}
