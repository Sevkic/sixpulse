using AutoMapper;
using project_api.dto;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Mappings
{
    public class AutoMapperTask : Profile
    {
        public AutoMapperTask()
        {
            CreateMap<Models.Task, TaskDto>()
                .ForMember(dest => dest.ProjectId, opt => opt.MapFrom(src => src.Project.Id))
                .ForMember(dest => dest.StatusId, opt => opt.MapFrom(src => src.Status.Id))
                .ForMember(dest => dest.StatusName, opt => opt.MapFrom(src => src.Status.Name))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => (PriorityEnum)src.Priority))
                .ForMember(dest => dest.ResponsibleId, opt => opt.MapFrom(src => src.ResponsibleUserId));

            CreateMap<TaskDto, Models.Task>()
                .ForMember(dest => dest.Project, opt => opt.MapFrom(src => new Project { Id = src.ProjectId }))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => new Models.TaskStatus { Id = src.StatusId, Name = src.Name }))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => (int)src.Priority))
                .ForMember(dest => dest.ResponsibleUserId, opt => opt.MapFrom(src => src.ResponsibleId));

            CreateMap<User, TaskMembersInfoDto>().ReverseMap();
        }
    }
}
