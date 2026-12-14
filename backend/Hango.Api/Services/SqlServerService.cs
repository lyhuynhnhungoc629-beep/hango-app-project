using Microsoft.Data.SqlClient;

namespace Hango.Api.Services;

public class SqlServerService
{
    private readonly string _connectionString;

    public SqlServerService(IConfiguration config)
    {
        _connectionString = config.GetConnectionString("HangoDatasetDB")
            ?? "Server=.\\SQLEXPRESS;Database=HangoDatasetDB;Trusted_Connection=True;TrustServerCertificate=True;Encrypt=False;";
    }

    public SqlConnection CreateConnection() => new SqlConnection(_connectionString);
}
