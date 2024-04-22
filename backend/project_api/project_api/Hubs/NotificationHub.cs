using Microsoft.AspNetCore.SignalR;


namespace project_api.Hubs
{
    public class NotificationHub : Hub
    {

        public void Echo(string message)
        {
            Clients.All.SendAsync("Send", message);
        }

    }
}
