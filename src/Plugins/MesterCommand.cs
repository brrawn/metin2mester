using QuantumCore.API.Game;
using QuantumCore.Game;
using QuantumCore.Game.Commands;

namespace Metin2Mester.Plugins;

// Játékban: /mester
[Command("mester", "Udvozlo uzenet")]
[CommandNoPermission] // bármelyik játékos használhatja
public class MesterCommand : ICommandHandler
{
    public Task ExecuteAsync(CommandContext context)
    {
        context.Player.SendChatInfo($"Udv a Metin2Mester szerveren, {context.Player.Name}!");
        return Task.CompletedTask;
    }
}
