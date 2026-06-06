{
    description = "Galeharp: hex flower weather engine with automatic ambient sound mixing";
    inputs = {
        nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
    };

    outputs = { self, nixpkgs }:
    let
        system = "x86_64-linux";
        pkgs = nixpkgs.legacyPackages.${system};
        nodejs = pkgs.nodejs_22;
    in {
        devShells.${system}.default = with pkgs; mkShell {
            buildInputs = [
                nodejs
                biome
                just
            ];
            shellHook = ''
                echo "galeharp dev shell: node $(node --version)"
            '';
        };

        # Production build served as a static site.
        # NOTE: npmDepsHash must be refreshed whenever package-lock.json changes
        #   (run: nix run nixpkgs#prefetch-npm-deps -- package-lock.json).
        packages.${system}.default = pkgs.buildNpmPackage {
            pname = "galeharp";
            version = "0.1.0";
            src = ./.;
            npmDepsHash = "sha256-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";
            inherit nodejs;
            installPhase = ''
                runHook preInstall
                cp -r dist $out
                runHook postInstall
            '';
        };
    };
}
