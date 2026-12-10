import {
  Activity,
  AlertTriangle,
  Boxes,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Lock,
  Network,
  Radar,
  Search,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Workflow,
  Wrench,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export default function TechIcon({ iconKey, className = 'h-5 w-5' }: TechIconProps) {
  switch (iconKey) {
    case 'git':
      return <GitBranch className={className} />;
    case 'docker':
      return <Container className={className} />;
    case 'cicd':
      return <Workflow className={className} />;
    case 'terraform':
      return <Layers className={className} />;
    case 'linux':
      return <Terminal className={className} />;
    case 'kubernetes':
      return <Boxes className={className} />;
    case 'jenkins':
      return <Wrench className={className} />;
    case 'aws':
      return <Cloud className={className} />;
    case 'aws-core':
      return <Server className={className} />;
    case 'database':
    case 'sql':
      return <Database className={className} />;
    case 'cloudwatch':
      return <Activity className={className} />;
    case 'backup':
      return <HardDrive className={className} />;
    case 'soc':
      return <ShieldCheck className={className} />;
    case 'radar':
      return <Radar className={className} />;
    case 'incident':
      return <AlertTriangle className={className} />;
    case 'siem':
      return <Eye className={className} />;
    case 'vuln':
      return <ShieldAlert className={className} />;
    case 'network':
      return <Network className={className} />;
    case 'devsecops':
      return <Lock className={className} />;
    case 'mitre':
      return <Shield className={className} />;
    case 'splunk':
    case 'elk':
      return <Search className={className} />;
    case 'qradar':
      return <Radar className={className} />;
    case 'wireshark':
      return <Activity className={className} />;
    case 'kali':
      return <Terminal className={className} />;
    case 'sysmon':
      return <Cpu className={className} />;
    case 'python':
      return <Code2 className={className} />;
    case 'flask':
      return <FileCode2 className={className} />;
    case 'web':
      return <Globe className={className} />;
    case 'powershell':
      return <Terminal className={className} />;
    case 'vscode':
      return <Code2 className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
