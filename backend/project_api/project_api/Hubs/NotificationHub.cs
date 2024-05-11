using Microsoft.AspNetCore.SignalR;
using System.Collections.Generic;
using System.Security.Claims;

namespace project_api.Hubs
{
    public class NotificationHub : Hub
    {
        private static readonly List<string> ConnectedClients = new List<string>();

        public override async Task OnConnectedAsync()
        {
            // Dodajemo ConnectionId novog klijenta u listu
            ConnectedClients.Add(Context.ConnectionId);
            await Console.Out.WriteLineAsync("OVO JE ID " + Context.ConnectionId);
            await base.OnConnectedAsync();
        }

        public override async Task OnDisconnectedAsync(Exception exception)
        {
            // Uklanjamo ConnectionId klijenta iz liste prilikom diskonekcije
            ConnectedClients.Remove(Context.ConnectionId);
            await base.OnDisconnectedAsync(exception);
        }

        public void Echo(string message)
        {
            // Slanje poruke svim povezanim klijentima
            Clients.All.SendAsync("Send", message);
        }
    }
}
