FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 5000

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . .
RUN dotnet restore "Kanban.Api.csproj"
RUN dotnet publish "Kanban.Api.csproj" -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
COPY sql ./sql
ENV ASPNETCORE_URLS=http://+:5000
ENTRYPOINT ["dotnet", "Kanban.Api.dll"]

