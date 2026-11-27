using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Libros.Domain.Entities;

namespace Libros.Infrastructure.Data.Configurations;

public class LibroConfiguration : IEntityTypeConfiguration<Libro>
{
    public void Configure(EntityTypeBuilder<Libro> b)
    {
        b.ToTable("libros");
        b.HasKey(x => x.Id);
        b.Property(x => x.Id).HasColumnName("id").ValueGeneratedOnAdd();
        b.Property(x => x.Titulo).HasColumnName("titulo").HasMaxLength(150).IsRequired();
        b.Property(x => x.Isbn).HasColumnName("isbn").HasMaxLength(20);
        b.Property(x => x.Anio).HasColumnName("anio");
        b.Property(x => x.Disponible).HasColumnName("disponible");
        b.Property(x => x.AutorId).HasColumnName("autor_id");
        b.Property(x => x.CategoriaId).HasColumnName("categoria_id");
        b.HasIndex(x => x.Isbn).IsUnique();
        b.HasOne(x => x.Autor).WithMany().HasForeignKey(x => x.AutorId).OnDelete(DeleteBehavior.Restrict);
        b.HasOne(x => x.Categoria).WithMany().HasForeignKey(x => x.CategoriaId).OnDelete(DeleteBehavior.Restrict);
    }
}