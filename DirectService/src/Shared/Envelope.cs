using System.Text.Json.Serialization;

namespace Shared;

public record Envelope
{
    public object? Result { get; }
    
    public Error? Error { get; }
    //public Errors? Errors { get; }

    public DateTime TimeGenerated { get; }
    
    public bool IsError => Error != null || (Error != null && Error.Messages.Any());
    //public bool IsError => Errors != null || (Errors != null && Errors.Any());

    [JsonConstructor]
    private Envelope(object? result, Error? error)
    {
        Result = result;
        Error = error;
        TimeGenerated = DateTime.Now;
    }
    //private Envelope(object? result, Errors? errors)
    
    public static Envelope Ok(object? result = null) => new(result, null);
    
    public static Envelope ToError(Error error) => new(null, error);
}

public record Envelope<T>
{
    public T? Result { get; }

    //public Errors? Errors { get; }
    public Error? Error { get; }

    public DateTime TimeGenerated { get; }
    
    public bool IsError => Error != null || (Error != null && Error.Messages.Any());

    [JsonConstructor]
    private Envelope(T? result, Error? error)
    {
        Result = result;
        Error = error;
        TimeGenerated = DateTime.Now;
    }
    
    public static Envelope<T> Ok(T? result = default) => new(result, null);
    
    public static Envelope<T> ToError(Error error) => new(default, error);
}