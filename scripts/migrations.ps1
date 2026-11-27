<#
  Uso:  .\scripts\migrations.ps1 -Name NombreDelCambio
  Crea una migracion nueva (despues de cambiar una entidad o agregar una tabla). Se aplican solas al arrancar la API.
  En Visual Studio (Package Manager Console):  Add-Migration NombreDelCambio -OutputDir Infrastructure/Data/Migrations
#>
param([Parameter(Mandatory = $true)][string]$Name)

$root = Split-Path $PSScriptRoot -Parent
$proj = Join-Path $root 'src\Libros\Libros.csproj'

dotnet ef migrations add $Name `
    --project $proj --startup-project $proj `
    --context AppDbContext `
    --output-dir Infrastructure/Data/Migrations