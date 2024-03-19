using AutoMapper;
using project_api.Models;
using project_api.Models.DTOs;

namespace project_api.Mappings
{
    public class AutoMapperActivity : Profile
    {
        public AutoMapperActivity()
        {
            CreateMap<Activity, ActivityDto>()
                .ForMember(dest => dest.Project, opt => opt.MapFrom(src => src.Project.name))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.Name))
                .ReverseMap()
                ;
        }
    }
}
