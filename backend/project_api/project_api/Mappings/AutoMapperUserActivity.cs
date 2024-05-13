using AutoMapper;
using project_api.dto.User;
using project_api.Models.userEntity;

namespace project_api.Mappings
{
    public class AutoMapperUserActivity : Profile
    {
        public AutoMapperUserActivity()
        {
            CreateMap<UserActivity, UserActivityDTO>()
                .ForMember(dest => dest.Created, opt => opt.MapFrom(src => src.CreatedDate.Ticks))
                .ForMember(dest => dest.CreatedBy, opt => opt.MapFrom(src => src.User.FirstName))
                .ForMember(dest => dest.projecId, opt => opt.MapFrom(src => src.projectId))
                .ForMember(dest => dest.taskId, opt => opt.MapFrom(src => src.taskId));

        }
    }
}
