import React from 'react';
import { StageAnimationType } from '../../../types/education.ts';
import { CiaTriadVisualizer } from './CiaTriadVisualizer.tsx';
import { VirtualLabVisualizer } from './VirtualLabVisualizer.tsx';
import { LinuxPermissionsVisualizer } from './LinuxPermissionsVisualizer.tsx';
import { TcpHandshakeVisualizer } from './TcpHandshakeVisualizer.tsx';
import { PythonSocketVisualizer } from './PythonSocketVisualizer.tsx';
import { PacketSnifferVisualizer } from './PacketSnifferVisualizer.tsx';
import { PentestPhasesVisualizer } from './PentestPhasesVisualizer.tsx';
import { FirewallDefenseVisualizer } from './FirewallDefenseVisualizer.tsx';
import { CapstoneAuditVisualizer } from './CapstoneAuditVisualizer.tsx';

interface StageInteractiveVisualizerProps {
  animationType?: StageAnimationType;
  stageNumber?: number;
  className?: string;
}

export const StageInteractiveVisualizer: React.FC<StageInteractiveVisualizerProps> = ({
  animationType,
  stageNumber,
  className = ''
}) => {
  // Determine effective animation type based on prop or stage number
  let type = animationType;
  if (!type && stageNumber) {
    switch (stageNumber) {
      case 1: type = 'cia-triad'; break;
      case 2: type = 'vm-setup'; break;
      case 3: type = 'permissions'; break;
      case 4: type = 'tcp-handshake'; break;
      case 5: type = 'python-socket'; break;
      case 6: type = 'packet-sniffer'; break;
      case 7: type = 'pentest-lifecycle'; break;
      case 8: type = 'firewall-defense'; break;
      case 9: type = 'capstone-audit'; break;
      default: type = 'cia-triad'; break;
    }
  }

  if (!type) {
    type = 'cia-triad';
  }

  return (
    <div className={`w-full ${className}`}>
      {type === 'cia-triad' && <CiaTriadVisualizer />}
      {type === 'vm-setup' && <VirtualLabVisualizer />}
      {type === 'permissions' && <LinuxPermissionsVisualizer />}
      {type === 'tcp-handshake' && <TcpHandshakeVisualizer />}
      {type === 'python-socket' && <PythonSocketVisualizer />}
      {type === 'packet-sniffer' && <PacketSnifferVisualizer />}
      {type === 'pentest-lifecycle' && <PentestPhasesVisualizer />}
      {type === 'firewall-defense' && <FirewallDefenseVisualizer />}
      {type === 'capstone-audit' && <CapstoneAuditVisualizer />}
    </div>
  );
};
