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
             .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => (PriorityEnum)src.Priority))
             .ForMember(dest => dest.ResponsibleId, opt => opt.MapFrom(src => src.ResponsibleUserId))
             .ReverseMap()
             .ForMember(dest => dest.Project, opt => opt.Ignore())
             .ForMember(dest => dest.Status, opt => opt.Ignore())
             .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => (int)src.Priority))
             .ForMember(dest => dest.ResponsibleUserId, opt => opt.MapFrom(src => src. ResponsibleId));

            CreateMap<User, TaskMembersInfoDto>().ReverseMap();
        }
    }
}
