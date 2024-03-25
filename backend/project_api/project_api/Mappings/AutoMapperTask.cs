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
                .ForMember(dest => dest.Project, opt => opt.MapFrom(src => src.Project.name))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name))
                .ReverseMap()
                ;

            CreateMap<User, TaskMembersInfoDto>()
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name));
                .ReverseMap();

        }
    }
}
