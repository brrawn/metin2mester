using QuantumCore.API.Game;
using QuantumCore.API.Game.Types.Entities;
using QuantumCore.Game;
using QuantumCore.Game.Commands;

namespace Metin2Mester.Plugins;

// Játékban: /yang  (csak admin / jogosult játékos)
[Command("yang", "Yang jovairas")]
public class YangCommand : ICommandHandler
{
    private const int Amount = 1_000_000; // itt állítható az összeg

    public Task ExecuteAsync(CommandContext context)
    {
        context.Player.AddPoint(EPoint.GOLD, Amount);
        context.Player.SendPoints();
        context.Player.SendChatInfo($"Kaptal {Amount} yangot.");
        return Task.CompletedTask;
    }
}
