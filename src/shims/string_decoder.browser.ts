export class StringDecoder {
  private readonly decoder: TextDecoder;

  constructor(encoding: string = 'utf8') {
    this.decoder = new TextDecoder(encoding === 'utf8' ? 'utf-8' : encoding);
  }

  write(buffer: Uint8Array): string {
    return this.decoder.decode(buffer, { stream: true });
  }

  end(buffer?: Uint8Array): string {
    return buffer ? this.decoder.decode(buffer) : this.decoder.decode();
  }
}
