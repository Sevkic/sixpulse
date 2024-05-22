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
                .ForMember(dest => dest.Text, opt => opt.MapFrom(src => src.Text))
                .ForMember(dest => dest.Created, opt => opt.MapFrom(src => src.CreatedDate))
                .ForMember(dest => dest.CreatedBy, opt => opt.MapFrom(src => src.User.FirstName))
                .ForMember(dest => dest.projectId, opt => opt.MapFrom(src => src.projectId))
                .ForMember(dest => dest.taskId, opt => opt.MapFrom(src => src.taskId))
                .ForMember(dest => dest.userId, opt => opt.MapFrom(src => src.User.UserId))
                .ForMember(dest => dest.profilePictureUrl, opt => opt.MapFrom(src => src.User.ProfilePhotoPath))
                .ForMember(dest => dest.ActivityType, opt => opt.MapFrom(src => src.Type));

        }
    }
}
    