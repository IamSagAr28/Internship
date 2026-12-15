import module1 from './module1_basics';
import module2 from './module2_osi';
import module3 from './module3_tcpip';
import module4 from './module4_ip';
import module5 from './module5_tcpudp';
import module6 from './module6_handshake';
import module7 from './module7_http';
import module8 from './module8_tls';
import module9 from './module9_dns';
import module10 from './module10_routing';
import module11 from './module11_sockets';
import module12 from './module12_loadbalancer';
import module13 from './module13_websockets';
import module14 from './module14_protocols';
import module15 from './module15_devices';
import module16 from './module16_scenarios';

export const modules = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9,
  module10,
  module11,
  module12,
  module13,
  module14,
  module15,
  module16
];

export const getModuleById = (id) => modules.find(m => m.id === id);
