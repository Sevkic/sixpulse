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
                .ForMember(dest => dest.StatusId, opt => opt.MapFrom(src => src.Status.ProjectTaskStatusId))
                .ForMember(dest => dest.ProjectTitle, opt => opt.MapFrom(src => src.Project.name))
                .ForMember(dest => dest.StatusName, opt => opt.MapFrom(src => src.Status.Name))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => (PriorityEnum)src.Priority))
                .ForMember(dest => dest.ResponsibleId, opt => opt.MapFrom(src => src.ResponsibleUserId))
                .ForMember(dest => dest.StatusColor, opt => opt.MapFrom(src => src.Status.Color))
                .ForMember(dest => dest.DueTime, opt => opt.Ignore())
                .ForMember(dest => dest.process, opt => opt.Ignore());


            CreateMap<TaskDto, Models.Task>()
                .ForMember(dest => dest.Project, opt => opt.MapFrom(src => new Project { Id = src.ProjectId }))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => new Models.TaskStatus { Id = src.StatusId, Name = src.Name }))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => (int)src.Priority))
                .ForMember(dest => dest.ResponsibleUserId, opt => opt.MapFrom(src => src.ResponsibleId));

            CreateMap<User, TaskMembersInfoDto>().ReverseMap();

            CreateMap<UpdateTaskDto, Models.Task>()
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.name))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.description))
                .ForMember(dest => dest.StartTime, opt => opt.MapFrom(src => src.startline))
                .ForMember(dest => dest.EndTime, opt => opt.MapFrom(src => src.deadline));

            CreateMap<Models.Task, UpdateTaskDto>()
                .ForMember(dest => dest.name, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.description, opt => opt.MapFrom(src => src.Description))
                .ForMember(dest => dest.startline, opt => opt.MapFrom(src => src.StartTime))
                .ForMember(dest => dest.deadline, opt => opt.MapFrom(src => src.EndTime));
        }
    }
}
