using AutoMapper;
using project_api.dto;
using project_api.Models;

namespace project_api.Mappings
{
    public class AutoMapperTaskToProject : Profile
    {
        public AutoMapperTaskToProject()
        {
            CreateMap<AddTaskToProjectDto, Models.Task>()
                .ForMember(dest => dest.StartTime, opt => opt.MapFrom(src => src.StartTime ?? DateTime.MinValue))
                .ForMember(dest => dest.EndTime, opt => opt.MapFrom(src => src.EndTime ?? DateTime.MinValue))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => src.Priority ?? null))
                .ForMember(dest => dest.Points, opt => opt.MapFrom(src => src.Points ?? 0))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description ?? ""))
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.Title ?? ""))
                .ForMember(dest => dest.ResponsibleUserId, opt => opt.MapFrom(src => src.ResponsibleId))
                .ForMember(dest => dest.Project, opt => opt.Ignore())
                .ForMember(dest => dest.Status, opt => opt.Ignore())
                .ForMember(dest => dest.UserTasks, opt => opt.Ignore())
                .ForMember(dest => dest.Comments, opt => opt.Ignore())
                .ForMember(dest => dest.LinkedTasks, opt => opt.Ignore())
                .ForMember(dest => dest.BlockedTasks, opt => opt.Ignore())
                .ForMember(dest => dest.Todos, opt => opt.Ignore());

            CreateMap<Models.Task, AddTaskToProjectDto>()
                .ForMember(dest => dest.StartTime, opt => opt.MapFrom(src => src.StartTime == DateTime.MinValue ? null : (DateTime?)src.StartTime))
                .ForMember(dest => dest.EndTime, opt => opt.MapFrom(src => src.EndTime == DateTime.MinValue ? null : (DateTime?)src.EndTime))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => src.Priority == null ? null : (PriorityEnum?)src.Priority))
                .ForMember(dest => dest.Points, opt => opt.MapFrom(src => src.Points))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description))
                .ForMember(dest => dest.Title, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.ResponsibleId, opt => opt.MapFrom(src => src.ResponsibleUserId))
                .ForMember(dest => dest.ProjectId, opt => opt.MapFrom(src => src.Project.Id))
                .ForMember(dest => dest.StatusId, opt => opt.MapFrom(src => src.Status.ProjectTaskStatusId))
                .ForMember(dest => dest.Assignees, opt => opt.Ignore())
                .ForMember(dest => dest.ToDos, opt => opt.Ignore())
                .ForMember(dest => dest.Urls, opt => opt.Ignore())
                .ForMember(dest => dest.BlockedBy, opt => opt.Ignore())
                .ForMember(dest => dest.Blocking, opt => opt.Ignore())
                .ForMember(dest => dest.Linked, opt => opt.Ignore());
        }
    }
}
