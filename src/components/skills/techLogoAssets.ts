// Official logos from Devicon (MIT) — https://devicon.dev
// aws.svg: wordmark recoloured to white, the official variant for dark backgrounds.
import java from '../../assets/logos/java.svg';
import spring from '../../assets/logos/spring.svg';
import angular from '../../assets/logos/angular.svg';
import typescript from '../../assets/logos/typescript.svg';
import rabbitmq from '../../assets/logos/rabbitmq.svg';
import docker from '../../assets/logos/docker.svg';
import jenkins from '../../assets/logos/jenkins.svg';
import aws from '../../assets/logos/aws.svg';
import argocd from '../../assets/logos/argocd.svg';
import grafana from '../../assets/logos/grafana.svg';
import postgresql from '../../assets/logos/postgresql.svg';
import sonarqube from '../../assets/logos/sonarqube.svg';
// Official marks taken from each project's site; Debezium and MCP only publish
// horizontal wordmarks, so these keep just the symbol.
import keycloak from '../../assets/logos/keycloak.svg';
import debezium from '../../assets/logos/debezium.svg';
import mcp from '../../assets/logos/mcp.svg';

/**
 * Logo image URLs per skill id. Combined skills (Docker · Jenkins) list several.
 * Skills missing here (e.g. microfrontends, a concept without a brand) fall back
 * to the hand-drawn icon in TechLogos.
 */
export const TECH_LOGO_ASSETS: Record<string, string[]> = {
  java: [java],
  'spring-boot': [spring],
  angular: [angular],
  typescript: [typescript],
  microservices: [rabbitmq],
  'docker-jenkins': [docker, jenkins],
  aws: [aws],
  argocd: [argocd],
  grafana: [grafana],
  postgresql: [postgresql],
  keycloak: [keycloak],
  debezium: [debezium],
  mcp: [mcp],
  sonarqube: [sonarqube],
};
