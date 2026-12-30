require('should');
import parse from '../index';

// https://github.com/dijs/infobox-parser/issues/37
describe('Should keep properties whose names contain umlauts or other Latin letters', () => {
  const source = [
    '{{Infobox Gemeinde in Deutschland',
    '|Name              = Muhr a.See',
    '|Längengrad        = 10/42/39/E',
    '|Höhe              = 417 <!-- Quelle: Geodatenzentrum -->',
    '|Gemeindeschlüssel = 09577114',
    '|Bürgermeister     = Dieter Rampe',
    '}}',
  ].join('\n');
  const properties = parse(source);

  it('name', () => {
    properties.general.should.have.property('name', 'Muhr a.See');
  });
  it('längengrad', () => {
    properties.general.should.have.property('längengrad', '10/42/39/E');
  });
  it('höhe', () => {
    properties.general.should.have.property('höhe', '417');
  });
  it('gemeindeschlüssel', () => {
    properties.general.should.have.property('gemeindeschlüssel', '09577114');
  });
  it('bürgermeister', () => {
    properties.general.should.have.property('bürgermeister', 'Dieter Rampe');
  });
});
