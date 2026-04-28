import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { id: 2, name: "Ferrari", base: "Maranello, Italy" },
  { id: 3, name: "Mercedes", base: "Brackley, United Kingdom" },
  { id: 4, name: "McLaren", base: "Woking, United Kingdom" },
  { id: 5, name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { id: 6, name: "Alpine", base: "Enstone, United Kingdom" },
  { id: 7, name: "Williams", base: "Grove, United Kingdom" },
  { id: 8, name: "Haas", base: "Kannapolis, United States" },
  { id: 9, name: "AlphaTauri", base: "Faenza, Italy" },
  { id: 10, name: "Alfa Romeo", base: "Hinwil, Switzerland" },
  { id: 11, name: "Lotus", base: "Hethel, United Kingdom" },
  { id: 12, name: "Benetton", base: "Enstone, United Kingdom" },
  { id: 13, name: "Brawn GP", base: "Brackley, United Kingdom" },
  { id: 14, name: "Renault F1 Team", base: "Enstone, United Kingdom" },
  { id: 15, name: "Toro Rosso", base: "Faenza, Italy" },
  { id: 16, name: "Force India", base: "Silverstone, United Kingdom" },
  { id: 17, name: "Sauber", base: "Hinwil, Switzerland" },
  { id: 18, name: "Jaguar Racing", base: "Milton Keynes, United Kingdom" },
  { id: 19, name: "BMW Sauber", base: "Hinwil, Switzerland" },
  { id: 20, name: "Brabham", base: "Chessington, United Kingdom" }
];

const drivers = [
  // 🟥 Red Bull
  { id: 1, name: "Max Verstappen", team: "Red Bull Racing" },
  { id: 2, name: "Sergio Perez", team: "Red Bull Racing" },

  // 🟥 Ferrari
  { id: 3, name: "Charles Leclerc", team: "Ferrari" },
  { id: 4, name: "Carlos Sainz", team: "Ferrari" },

  // ⚫ Mercedes
  { id: 5, name: "Lewis Hamilton", team: "Mercedes" },
  { id: 6, name: "George Russell", team: "Mercedes" },

  // 🟧 McLaren
  { id: 7, name: "Lando Norris", team: "McLaren" },
  { id: 8, name: "Oscar Piastri", team: "McLaren" },

  // 🟢 Aston Martin
  { id: 9, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 10, name: "Lance Stroll", team: "Aston Martin" },

  // 🔵 Alpine
  { id: 11, name: "Pierre Gasly", team: "Alpine" },
  { id: 12, name: "Esteban Ocon", team: "Alpine" },

  // 🔵 Williams
  { id: 13, name: "Alexander Albon", team: "Williams" },
  { id: 14, name: "Logan Sargeant", team: "Williams" },

  // ⚪ Haas
  { id: 15, name: "Kevin Magnussen", team: "Haas" },
  { id: 16, name: "Nico Hulkenberg", team: "Haas" },

  // 🔵 AlphaTauri
  { id: 17, name: "Yuki Tsunoda", team: "AlphaTauri" },
  { id: 18, name: "Daniel Ricciardo", team: "AlphaTauri" },

  // ⚪ Alfa Romeo
  { id: 19, name: "Valtteri Bottas", team: "Alfa Romeo" },
  { id: 20, name: "Zhou Guanyu", team: "Alfa Romeo" },

  // 🟡 Lotus (histórico)
  { id: 21, name: "Ayrton Senna", team: "Lotus" },
  { id: 22, name: "Nelson Piquet", team: "Lotus" },

  // 🟢 Benetton
  { id: 23, name: "Michael Schumacher", team: "Benetton" },
  { id: 24, name: "Johnny Herbert", team: "Benetton" },

  // ⚫ Brawn GP
  { id: 25, name: "Jenson Button", team: "Brawn GP" },
  { id: 26, name: "Rubens Barrichello", team: "Brawn GP" },

  // 🟡 Renault
  { id: 27, name: "Fernando Alonso (2005)", team: "Renault F1 Team" },
  { id: 28, name: "Giancarlo Fisichella", team: "Renault F1 Team" },

  // 🔵 Toro Rosso
  { id: 29, name: "Sebastian Vettel", team: "Toro Rosso" },
  { id: 30, name: "Carlos Sainz Jr (2015)", team: "Toro Rosso" },

  // 🟠 Force India
  { id: 31, name: "Sergio Perez (FI)", team: "Force India" },
  { id: 32, name: "Nico Hulkenberg (FI)", team: "Force India" },

  // ⚪ Sauber
  { id: 33, name: "Kimi Raikkonen (Sauber)", team: "Sauber" },
  { id: 34, name: "Felipe Massa (Sauber)", team: "Sauber" },

  // 🟢 Jaguar
  { id: 35, name: "Mark Webber", team: "Jaguar Racing" },
  { id: 36, name: "Eddie Irvine", team: "Jaguar Racing" },

  // ⚪ BMW Sauber
  { id: 37, name: "Robert Kubica", team: "BMW Sauber" },
  { id: 38, name: "Nick Heidfeld", team: "BMW Sauber" },

  // ⚫ Brabham
  { id: 39, name: "Nelson Piquet (Brabham)", team: "Brabham" },
  { id: 40, name: "Niki Lauda", team: "Brabham" }
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  }
);

server.listen({ port: 3333 }, () => {
  console.log("Server init");
});
server.get("/teams/:id/drivers", async (request, response) => {
  const id = parseInt((request.params as any).id);

  // encontrar a equipe
  const team = teams.find((t) => t.id === id);

  if (!team) {
    return response.code(404).send({ message: "Team not found" });
  }

  // filtrar os drivers da equipe
  const teamDrivers = drivers.filter(
    (d) => d.team === team.name
  );

  return response.send({
    team: team.name,
    drivers: teamDrivers,
  });
});