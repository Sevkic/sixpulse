using AutoMapper;
using project_api.dto;
using project_api.Models;

namespace project_api.Mappings
{
    public class AutoMapperNotification : Profile
    {
        public AutoMapperNotification()
        {
            CreateMap<Notification, NotificationDto>()
                .ForMember(dest => dest.SenderId,opt => opt.MapFrom(src => src.Sender.UserId))
                .ForMember(dest => dest.SenderUsername,opt => opt.MapFrom(src => src.Sender.Username))
                .ForMember(dest => dest.ReceiverId,opt => opt.MapFrom(src => src.Receiver.UserId))
                .ReverseMap();
            CreateMap<Notification, AddNotificationRequestDto>().ReverseMap();
            CreateMap<Notification, UpdateNotificationDto>().ReverseMap();
        }
    }
}
